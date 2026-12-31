# ePerfuma web

The web version of the ePerfuma perfume shop app, using the same colours, fonts and photos.
Built with Next.js, Tailwind CSS, react-hook-form and class-validator.
There is no backend: signing in or signing up goes straight to the homepage, and a valid
forgot password form shows `alert("Ready to send to backend")`.

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

## Pages

| URL                | What it is      |
| ------------------ | --------------- |
| `/`                | Homepage        |
| `/register`        | Create account  |
| `/login`           | Sign in         |
| `/forget-password` | Ask for a reset |

## How it fits together

- `app/(account)/layout.tsx`: the layout shared by the three form pages
- `validation/account.ts`: one class per form, with its fields and rules
- `validation/same-as.ts`: custom rule that compares two fields
- `hooks/use-validated-form.ts`: connects the rules to react-hook-form
- `hooks/use-demo-session.ts`: pretend login behind the "Log out" button, for show only
- `components/field.tsx`: label, input or dropdown, and error message
- `data/perfumes.ts`: sample products

Photo credits are in `public/perfumes/CREDITS.md`.
