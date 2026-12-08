import { projects } from "./projectsTracker.js";
import {getCurrentTodo, updateDisplay } from "./updateDisplay.js";
import { getCurrentView } from "./updateDisplay.js";
import { updateProjectInLocalStorage } from "./localStorageTracker.js";
import { getCurrentFormMode } from "./updateDisplay.js";

class Todo {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.id = crypto.randomUUID();
        this.completed = false;
    }
};

function addToDoToProject(title, description, dueDate, priority, project) {
    const toDoItem = new Todo(title, description, dueDate, priority);
    project.todos.push(toDoItem)
}

const taskFormContainer = document.querySelector(".task-form-container");
const taskForm = document.getElementById("task-form");
const taskCard = document.getElementById("task-card")

taskFormContainer.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    const entries = Object.fromEntries(data.entries());
    const project = projects.find(obj => obj.id === entries["project-list"]);
    if (getCurrentFormMode() === "add") {

        addToDoToProject(entries.title, entries.description, entries.dueDate, entries.priority, project);
        
        if (getCurrentView() === project) {
            updateDisplay();
        }
    } else if (getCurrentFormMode() === "edit") {

        const todo = getCurrentTodo();

        if (entries["project-list"] !== getCurrentView().id) {
            project.todos.push(todo)
            removeObjectWithId(getCurrentView(), todo.id);


        }
        todo.title = entries.title;
        todo.description = entries.description;
        todo.dueDate = entries.dueDate;
        todo.priority = entries.priority;

        updateDisplay();
    }
    updateProjectInLocalStorage(projects);
    taskForm.close();

})

export function removeObjectWithId(currProject, id) {

    const objWithIdIndex = currProject.todos.findIndex((item) => item.id === id);
    if (objWithIdIndex !== -1) {
        currProject.todos.splice(objWithIdIndex, 1);
    }
    taskCard.close();
}

