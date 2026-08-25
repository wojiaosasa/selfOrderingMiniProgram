# selfOrderingMiniProgram

Native WeChat Mini Program for the family self-ordering MVP.

## Stack

- WXML
- WXSS
- TypeScript
- TDesign Miniprogram

## Local Setup

Install dependencies:

```bash
npm install
```

Run TypeScript checks:

```bash
npm run typecheck
```

Generate JavaScript from TypeScript:

```bash
npx tsc
```

Open this directory in WeChat DevTools. The configured mini program root is
`miniprogram/`.

The backend API base URL is configured in `miniprogram/app.ts`:

```ts
apiBaseUrl: 'http://localhost:8080/api'
```

For a real device preview, replace `localhost` with a LAN-reachable backend host
and allow the domain in WeChat DevTools development settings.

## Structure

- `miniprogram/services`: API wrappers for backend routes.
- `miniprogram/types`: Shared business types.
- `miniprogram/pages`: MVP pages for auth, chef, and diner flows.
- `miniprogram/utils`: Shared page helpers for session, menu, cart, orders, and
  dish forms.
- `tests`: Lightweight TypeScript contract checks for reusable helpers.

## MVP Flow

1. Login with WeChat development login.
2. Select chef or diner role.
3. Chef creates dishes, shares binding code, and handles orders.
4. Diner binds a chef, adds dishes to the cart, submits an order, and tracks
   status.
