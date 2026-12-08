import { projects } from "./projectsTracker.js";
import {getCurrentTodo, updateDisplay } from "./updateDisplay.js";
import { getCurrentView } from "./updateDisplay.js";
import { updateProjectInLocalStorage } from "./localStorageTracker.js";
import { getCurrentFormMode } from "./updateDisplay.js";

class toDo {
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
    const toDoItem = new toDo(title, description, dueDate, priority);
    const respectiveProject = projects.find(item => item.id === project.id);
    respectiveProject.todos.push(toDoItem)
}

const taskFormContainer = document.querySelector(".task-form-container");
const taskForm = document.getElementById("task-form");
const taskCard = document.getElementById("task-card")

taskFormContainer.addEventListener("submit", (e) => {
    if (getCurrentFormMode() == "add") {
        e.preventDefault();
        const data = new FormData(e.target);
        const entries = Object.fromEntries(data.entries());
        const objWithIdIndex = projects.findIndex((obj) => obj.id === entries["project-list"]);


        addToDoToProject(entries.title, entries.description, entries.dueDate, entries.priority, projects[objWithIdIndex]);
        

        if (getCurrentView() == projects[objWithIdIndex]) {
            updateDisplay();
        }
        updateProjectInLocalStorage(projects);
        taskFormContainer.reset();
        taskForm.close();
    }

    if (getCurrentFormMode() == "edit") {
        e.preventDefault();

        const todo = getCurrentTodo();


        const data = new FormData(e.target);
        const entries = Object.fromEntries(data.entries());
        const objWithIdIndex = projects.findIndex((obj) => obj.id === entries["project-list"]);


        if (entries["project-list"] !== getCurrentView().id) {
            const projectDestination = projects[objWithIdIndex]
            projectDestination.todos.push(todo)
            removeObjectWithId(getCurrentView(), todo.id);


        }
        todo.title = entries.title;
        todo.description = entries.description;
        todo.dueDate = entries.dueDate;
        todo.priority = entries.priority;

        updateDisplay();
        updateProjectInLocalStorage(projects);
        taskForm.close();
    }
})

export function removeObjectWithId(currProject, id) {
    const project = projects.find(item => item == currProject);

    const objWithIdIndex = project.todos.findIndex((item) => item.id === id);
    if (objWithIdIndex !== -1) {
        project.todos.splice(objWithIdIndex, 1);
    }
    taskCard.close();
}

