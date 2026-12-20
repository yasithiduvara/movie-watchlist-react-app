# CineTrack Movie Watchlist

CineTrack is a responsive single-page movie watchlist built with React and TypeScript. It reads initial movie records from a public JSON file and demonstrates routing, simulated authentication, CRUD operations, local and global state, validation, accessibility and component testing.

> Deployment URL: to be added after the GitHub Pages deployment is created.

## Demo account

- Email: `demo@cinetrack.app`
- Password: `Movies123`

The account is entirely simulated. Do not enter a real password or confidential information.

## Features

- Public landing and login pages
- Protected watchlist, create, detail and edit routes
- Twelve movie records loaded from `public/data/movies.json`
- Loading, error, empty and no-search-result states
- Create, read, update and delete operations with immediate interface updates
- Pre-populated editing and an accessible delete confirmation dialog
- Search by title, filtering by genre/status and four sorting options
- Controlled forms with inline validation and disabled invalid submission
- Zustand stores for movie and authentication state
- Session-based simulated token and logout redirect
- Responsive layouts for mobile and laptop displays
- Semantic landmarks, labels, skip navigation and keyboard focus styles
- Thirteen Vitest and React Testing Library tests

## Technology

- React 19 and TypeScript
- Vite
- React Router with `HashRouter`
- Zustand
- Vitest, jsdom and React Testing Library
- Custom responsive CSS

## Install and run

Requirements: a current Node.js release and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

Useful commands:

```bash
npm run dev       # start the development server
npm test          # run all tests once
npm run test:watch
npm run lint      # run ESLint
npm run build     # type-check and create the production build
npm run preview   # preview the production build
```

## Routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/#/` | Landing page and watchlist summary | Public |
| `/#/login` | Simulated login | Public |
| `/#/watchlist` | Search and manage movies | Protected |
| `/#/movies/new` | Create a movie | Protected |
| `/#/movies/:movieId` | Dynamic movie details | Protected |
| `/#/movies/:movieId/edit` | Pre-populated update form | Protected |
| Any unknown route | Not-found page | Public |

`HashRouter` is deliberate because GitHub Pages does not provide server-side SPA route fallback. The Vite `base` is relative so built assets and the JSON data work below a repository sub-path.

## Project structure

```text
public/
└── data/movies.json
src/
├── components/
│   ├── common/
│   └── movies/
├── layouts/
├── pages/
├── routes/
├── services/
├── stores/
├── test/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

Common components such as `Button`, `FormField`, `PageHeader`, `StateMessage`, `LoadingSpinner` and `ConfirmDialog` have focused responsibilities and are reused across pages. Movie-specific presentation and form logic live in `components/movies`.

## JSON data and service layer

`public/data/movies.json` contains twelve records. Each record follows this shape:

```ts
interface Movie {
  id: string
  title: string
  releaseYear: number
  genre: MovieGenre
  status: 'plan-to-watch' | 'watching' | 'watched'
  rating: number | null
  notes: string
  dateAdded: string
}
```

`movieService.ts` owns the JSON path and all simulated asynchronous CRUD requests. The fetched value is treated as `unknown` and checked before being returned. The movie store catches request errors and exposes loading, error and operation-error states to the interface.

The static JSON file cannot be changed by the browser. Create, update and delete operations therefore modify Zustand state only. These changes are intentionally lost after a full page refresh, and the application displays this limitation to users.

## State management

- `movieStore.ts` owns globally shared movie records, loading state, request errors and CRUD actions.
- `authStore.ts` owns the simulated session, login status, authentication errors and logout.
- Component state owns local concerns such as forms, touched fields, filters and dialog visibility.

This separation prevents local interface concerns from being placed unnecessarily in the global store while avoiding prop drilling for data shared across routes.

## Forms and validation

The movie form uses controlled inputs and validates:

1. Required title with minimum and maximum lengths.
2. Whole release year between 1888 and two years beyond the current year.
3. Required valid genre.
4. Required valid watch status.
5. Optional rating between 0 and 10.
6. Notes with a maximum of 400 characters.

Errors are associated with their inputs, invalid fields receive `aria-invalid`, and the submit button remains disabled until the complete form is valid.

## Authentication and security limitations

Successful login creates a random demonstration token and stores the simulated session in `sessionStorage`. Protected routes redirect signed-out visitors to login, and logout removes the stored session before redirecting.

This is not real security. All credentials and checks exist in downloadable client-side JavaScript. `sessionStorage` limits persistence to the current browser session, but scripts running on the same origin can still read it. An XSS vulnerability could therefore steal the token. A production application should authenticate through a secured backend, use suitable server-managed sessions or protected cookies, enforce authorisation on every server request and apply a strong Content Security Policy.

## Accessibility and responsive design

- Semantic header, navigation, main, footer, section and article elements
- Associated labels and field-level error descriptions
- Skip-to-content link and visible keyboard focus
- Accessible status/alert announcements
- Keyboard-closeable delete dialog with initial focus
- Reduced-motion support
- Layout breakpoints for approximately 375 px and 1280 px screens

Lighthouse should be run with the Mobile preset on the Home and Watchlist pages before final submission. Add those result screenshots to the evidence PDF.

## Testing

Run:

```bash
npm test
```

The current suite contains 13 tests across four files. It covers valid and invalid movie data, service success/error handling, form validation, controlled form submission, update-form pre-population, and protected-route behaviour.

## GitHub Pages deployment

The application is prepared for static deployment with a relative Vite base and hash-based routing. Before submission:

1. Create or connect the GitHub repository.
2. Configure GitHub Pages to publish the built site.
3. Run `npm run build` and deploy the contents using the selected Pages workflow.
4. Test the home page and a protected hash route on mobile and laptop widths.
5. Replace the deployment placeholder at the top of this README with the public URL.
6. Add the repository URL, deployed URL and final commit hash to `submission.txt`.

## Known limitations

- Authentication is simulated and must not protect real information.
- CRUD changes reset after a full page refresh.
- The application has no database, backend or third-party movie API.
- Deployment URL and evidence screenshots must be added after deployment.

## Reflection draft — personalise before submission

CineTrack was built as a focused movie watchlist because the domain provides a clear way to demonstrate client-side data handling, routing and CRUD operations without requiring a backend. The application loads a typed JSON dataset through a dedicated service, then keeps user changes in a Zustand store. I separated globally shared movie and authentication state from local form, filter and dialog state. This helped me understand that global state is useful only when several routes need the same information; temporary interface details are simpler and safer inside their owning components.

One significant challenge was designing simulated functionality without making it appear more secure or persistent than it is. The interface therefore explains that CRUD changes reset on refresh. Authentication uses a demonstration token in `sessionStorage`, protected routes and logout, but the implementation and documentation make clear that client-side checks can be bypassed. Although `sessionStorage` is less persistent than local storage, it remains accessible to JavaScript and could be exposed by an XSS attack. A real application would require server-side authentication and authorisation.

I also learned how reusable components and strict TypeScript types reduce duplication. The same form supports both creation and editing, while the edit route supplies existing values. Service and component tests check error handling, validation and route protection rather than only checking that text renders. With more time, I would connect the application to a genuine backend, add user-specific lists, persist changes and run automated accessibility checks in continuous integration. Before submission I will also use Lighthouse, test the deployed site on physical mobile and laptop devices, and replace this draft with a reflection that accurately describes my own development and learning process.

## AI use declaration

OpenAI Codex was used to help plan the architecture, generate a substantial portion of the initial React/TypeScript implementation, draft tests and CSS, and review build and lint output. Most of the initial code structure was AI-influenced. The student remains responsible for reviewing, understanding, testing, adapting and explaining every submitted part. This declaration must be updated if any other AI tools are used.
