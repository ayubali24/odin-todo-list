import {projects } from "./projectsTracker.js";
// import { displayToDoItems } from "./updateDisplay.js";
export function updateProjectInLocalStorage(projects) {
    localStorage.setItem("Projects", JSON.stringify(projects));
}

export function getData() {
    const projectsInLocalStorage = JSON.parse(localStorage.getItem("Projects"));
    if (projectsInLocalStorage === null) {
        return;
    }

    projects.length = 0;
    projects.push(...projectsInLocalStorage)

}

