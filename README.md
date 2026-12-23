# My Expertify

A responsive, multi-page expert discovery and freelance project marketplace interface built with React and Vite. My Expertify brings clients and independent professionals together: clients can explore experts and services, while professionals can browse sample project listings.

> **Project status:** Frontend demonstration / portfolio project. The application currently uses local sample data and client-side form validation. It does not include a backend, persistent user accounts, real authentication, payments, or server-side project submissions.

## Overview

My Expertify is designed around two user journeys:

- **Clients** can discover experts, explore service categories, review pricing information, and try the project-posting flow.
- **Experts and freelancers** can browse example project listings, search by keyword, and filter opportunities by category.

The interface includes reusable UI components, route-based pages, responsive styling, and a light/dark theme preference.

## Features

- Multi-page single-page application with client-side routing.
- Expert directory with keyword search and category filtering.
- Individual expert profile pages.
- Project directory with keyword search and category filtering.
- Individual project detail pages.
- Service catalogue and individual service detail pages.
- Pricing, About, and How It Works pages.
- Login and sign-up interface demonstrations with client-side validation.
- Project-posting and contact form demonstrations with client-side validation.
- Responsive navigation and mobile menu.
- Light and dark theme preference saved in browser local storage.
- Reusable cards, page headers, calls to action, navigation, and footer components.
- Custom not-found page for unknown routes.

## Tech stack

| Technology | Purpose |
| --- | --- |
| [React 18](https://react.dev/) | Component-based UI development |
| [Vite 5](https://vite.dev/) | Development server and production build tooling |
| [React Router 6](https://reactrouter.com/) | Client-side routing and navigation |
| [React Icons](https://react-icons.github.io/react-icons/) | Interface icons |
| JavaScript (ES modules) | Application logic |
| CSS3 | Layout, responsive styling, and theme variables |
| HTML5 | Application entry document |

## Getting started

### Prerequisites

Install a current [Node.js](https://nodejs.org/) LTS release. npm is included with Node.js.

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/my-expertify.git
cd my-expertify
```

Replace `<your-username>` with your GitHub username, or use the repository URL shown on your GitHub page.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (typically `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates an optimised production build in `dist/`. |
| `npm run preview` | Serves the production build locally for a final check. |

To verify a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
my-expertify/
├── public/
│   └── favicon.png              # Static public favicon
├── src/
│   ├── assets/
│   │   └── logo.png             # Application logo
│   ├── components/              # Reusable interface components
│   │   ├── AnnouncementBar.jsx
│   │   ├── CTA.jsx
│   │   ├── ExpertCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Services.jsx
│   │   └── WhyUs.jsx
│   ├── pages/                   # Route-level page components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── ExpertProfile.jsx
│   │   ├── FindExperts.jsx
│   │   ├── FindWork.jsx
│   │   ├── Home.jsx
│   │   ├── HowItWorksPage.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── PostProject.jsx
│   │   ├── Pricing.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── ServiceDetail.jsx
│   │   ├── ServicesPage.jsx
│   │   └── Signup.jsx
│   ├── App.jsx                  # Application layout and route definitions
│   ├── data.js                  # Sample experts, projects, and services
│   ├── index.css                # Global styles and theme definitions
│   └── main.jsx                 # React application entry point
├── .editorconfig                # Consistent editor defaults
├── .gitignore                   # Files excluded from version control
├── index.html                   # Vite HTML entry point
├── package-lock.json            # Locked dependency tree
├── package.json                 # Dependencies and npm scripts
├── README.md                    # Project documentation
└── vite.config.js               # Vite configuration
```

## Application routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/experts` | Browse and filter experts |
| `/experts/:id` | Expert profile |
| `/work` | Browse and filter projects |
| `/work/:id` | Project details |
| `/services` | Browse services |
| `/services/:slug` | Service details |
| `/pricing` | Pricing |
| `/how-it-works` | How It Works |
| `/about` | About |
| `/contact` | Contact form demonstration |
| `/login` | Login form demonstration |
| `/signup` | Registration form demonstration |
| `/post-project` | Project submission form demonstration |

Unknown routes display a custom not-found page.

## Data and application behaviour

The current demonstration content is maintained in `src/data.js`. Expert profiles, project listings, service information, and category options are imported by the relevant pages and components.

Search and category filters operate on this local in-memory sample data. The theme preference is stored in browser `localStorage` under the key `expertify-theme`.

### Current limitations

This repository contains the frontend only. In particular:

- Login and sign-up validate form fields in the browser but do not authenticate users or create accounts.
- Contact and project-posting forms show a client-side confirmation; they do not send or store submissions.
- Expert, project, and service content is sample data rather than data loaded from an API.
- There is no database, backend API, payment integration, or user dashboard.

Do not enter real passwords or sensitive personal information into the demo forms.

## Deployment

The production build is generated in the `dist/` directory:

```bash
npm run build
```

Deploy the contents of `dist/` to a static hosting provider such as Vercel, Netlify, or GitHub Pages. Because the app uses React Router's browser-history routing, configure the host to serve `index.html` as the fallback for application routes; otherwise, directly refreshing a nested route may return a 404.

For GitHub Pages, configure the Vite `base` option to match the repository path before deploying. For Vercel or Netlify, add an SPA rewrite/fallback rule if the platform does not configure it automatically.

## Development notes

- Keep reusable visual elements in `src/components/`.
- Keep route-level views in `src/pages/`.
- Keep shared demonstration content in `src/data.js` until an API/backend is introduced.
- Update this README when routes, dependencies, setup steps, or application capabilities change.

## Future improvements

Potential next steps for evolving the demo into a full-stack application:

- Add a backend API and database for users, experts, projects, and enquiries.
- Implement secure authentication and role-based access for clients and experts.
- Persist project submissions and contact enquiries.
- Add booking, messaging, and payment workflows.
- Add automated tests and a continuous integration build check.

## Contributing

Contributions and suggestions are welcome. For a change:

1. Fork the repository.
2. Create a focused branch for your change.
3. Make and test the update locally.
4. Open a pull request with a clear summary of the change.

## License

No open-source license has been specified yet. Unless a license is added to this repository, the code remains subject to the repository owner's rights and should not be assumed to be available for reuse, modification, or redistribution.
