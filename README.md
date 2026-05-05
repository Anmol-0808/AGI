# AGI Partners

AGI Partners is a React-based website for a chartered accountancy and tax advisory firm. The site presents tax planning, GST and compliance, audit, business advisory, and NRI-focused tax and investment services in a modern, responsive interface.

The app includes two main experiences:

- Home: firm overview, client metrics, income tax benefits, tax calculator, service categories, and calls to action.
- NRI Portal: NRI tax and investment landing page, country-wise tax calculator, expression-of-interest form, service details, and contact section.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn-ui and Radix UI components
- React Router
- TanStack Query
- Vitest

## Project Structure

```text
src/
  components/
    home/          Home page sections
    nri/           NRI portal sections
    ui/            Shared shadcn-ui components
  hooks/           Shared React hooks
  lib/             Utility helpers
  pages/           Route-level pages
  test/            Test setup and sample tests
public/            Static assets
```

## Getting Started

Install Node.js first. Node 18 or newer is recommended.

Clone the repository:

```sh
git clone https://github.com/Anmol-0808/AGI.git
cd AGI
```

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173/
```

Open that URL in your browser to view the app.

## Available Scripts

Run the development server:

```sh
npm run dev
```

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

Run ESLint:

```sh
npm run lint
```

Run tests once:

```sh
npm run test
```

Run tests in watch mode:

```sh
npm run test:watch
```

## Build Output

Production files are generated in the `dist/` directory after running:

```sh
npm run build
```

The `dist/` folder is ignored by Git because it is generated output.

## Notes for Contributors

- Keep reusable UI pieces inside `src/components/ui`.
- Add page-specific sections under `src/components/home` or `src/components/nri`.
- Use Tailwind utility classes for styling.
- Keep generated folders such as `node_modules/` and `dist/` out of commits.

## Repository

GitHub: https://github.com/Anmol-0808/AGI
