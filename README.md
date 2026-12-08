# To-Do List

## Live Demo

[View the live application](https://ayubali24.github.io/odin-todo-list/)

A browser-based task manager built as part of [The Odin Project](https://www.theodinproject.com/lessons/javascript-todo-list)'s Full Stack JavaScript curriculum. The project focuses on modular JavaScript, DOM manipulation, application state, and persistent browser storage.

## Features

- Create projects and organize tasks within them, including a default project.
- Create, view, edit, delete, and move tasks between projects.
- Assign descriptions, due dates, and priorities to tasks.
- Mark and unmark tasks as complete; completed tasks appear below incomplete tasks.
- Preserve task identity and completion status when moving tasks between projects.
- Identify the selected project and task priorities through visual indicators.
- Save and restore projects and tasks using localStorage.
- Use modal dialogs and a responsive interface.

## Technologies

- HTML and CSS
- Vanilla JavaScript (ES modules)
- Webpack
- Web Storage API (localStorage)
- Git and GitHub

## Running locally

Clone the repository and install its dependencies:

```bash
git clone https://github.com/ayubali24/odin-todo-list.git
cd odin-todo-list
npm install
```

Start the development server:

```bash
npx webpack serve
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

To create a production build in `dist/`:

```bash
npx webpack --mode production
```

## What I learned

- Organizing JavaScript into modules and managing shared application state.
- Modeling tasks and projects with classes and objects.
- Using closures and event delegation for dynamically generated elements.
- Handling form submissions and reusable modal dialogs.
- Using array methods and object references to render and transfer tasks without losing their state.
- Reducing duplicated logic and unnecessary state through refactoring.
- Persisting and restoring data with JSON and localStorage.

## Data storage

Tasks and projects are stored in the browser's localStorage. They persist across page refreshes in the same browser and site origin, but are not synchronized across devices or browsers. Clearing the site's stored data removes saved tasks and projects.

## Acknowledgments

Built as part of [The Odin Project](https://www.theodinproject.com/). AI assistance was used for CSS styling, code-review feedback, and debugging guidance.
