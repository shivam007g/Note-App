# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Notes App

A simple notes app built with React where you can add, edit, delete and mark notes as done. Notes are saved in the browser, so they stay after a refresh.

![Notes App Screenshot](./screenshot/notes-app.png)

## Features

- Add a note with a title and description
- Edit an existing note
- Delete a note
- Mark a note as done (and undo it)
- Notes are saved in localStorage
- Responsive layout (4 → 2 → 1 columns)

## Tech Stack

- React (useState, useEffect)
- CSS (Flexbox, Grid, media queries)
- Font Awesome icons
- localStorage

## Run Locally

```bash
git clone https://github.com/shivam007g/notes-app.git
cd notes-app
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## What I Learned

- Managing state with `useState`
- Saving and loading data with `useEffect` and localStorage
- Rendering lists with `map` and updating them with `filter`
- Building a responsive layout with CSS Grid

## Author

Shivam Gupta - [GitHub](https://github.com/shivam007g) | [LinkedIn](https://www.linkedin.com/in/shivam-gupta-762823309)
