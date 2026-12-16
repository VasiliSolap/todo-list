# Checkmate — React Todo App

Checkmate is a todo list app built with React during the Code the Dream React course. Users log in, then add, edit, complete and delete their todos. The todos are saved on the Code the Dream Todo List API, so the list is there after every login. The project shows routing, global state with Context and reducers, server-side sorting and search, and a responsive design.

## Live Demo

[View Live Application](https://todo-list-psi-lime-19.vercel.app)

Log in with an account from the Code the Dream Todo List API.

## Features

- Log in and log off; protected pages for logged-in users only
- Add, edit, complete and delete todos
- Mark todos as completed or active again with a custom checkbox
- Filter todos: All, Active, Completed (the filter is saved in the URL)
- Sort by date or title, ascending or descending
- Search todos by title with debounced requests
- Pagination with Previous / Next buttons
- Profile page with todo statistics and a completion progress bar
- Input validation with clear error messages
- Loading, error and empty states
- Responsive layout for phones, tablets and desktops

## Technologies Used

- React 19 (useState, useEffect, useReducer, useContext, useMemo, useCallback)
- React Router 7
- CSS Modules
- Vite
- ESLint and Prettier
- Code the Dream Todo List API

## Screenshots

### Desktop

![Desktop view](./screenshots/desktop.png)

### Mobile

![Mobile view](./screenshots/mobile.png)

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- An account on the Code the Dream Todo List API

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/VasiliSolap/todo-list.git
   cd todo-list
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3001 in your browser.

## Available Scripts

- `npm run dev` — start the dev server with hot reload
- `npm run build` — build the app for production into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — check the code with ESLint

## Design Decisions

- **CSS Modules.** Each component has its own `.module.css` file, so class names never clash and styles live next to the component. This approach comes with Vite and needs no extra libraries.
- **Design tokens.** Colors, font sizes, spacing and radius are CSS custom properties in `src/index.css`. Each color has one role: teal primary for main actions and active links, slate secondary for labels and secondary buttons, amber accent for small highlights, red for delete buttons and errors.
- **Typography.** The system font stack loads fast and reads well on every device. Headings use a clear size scale; body text is 16px with 1.5 line height.
- **Accessibility.** Every input has a label, text has good contrast, keyboard focus is always visible, buttons and links are at least 44px tall, and the custom checkbox keeps the real input for keyboard and screen reader users.
- **Shared components.** `Button`, `Alert` and `TextInputWithLabel` give the whole app one look for actions, messages and form fields.
- **Security.** Todo titles are trimmed, required and limited to 100 characters. Error messages never show server details or stack traces. React escapes all text, and no secrets are stored in the client code.

## Future Improvements

- Dark / light theme toggle
- Drag and drop to reorder todos
- Due dates and priorities
- Unit tests with Vitest and React Testing Library
- Better offline support

## License

MIT

## Contact

Vasili Solap — [GitHub](https://github.com/VasiliSolap)
