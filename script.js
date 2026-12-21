
// TaskFlow - Task Scheduler Tool

let tasks = JSON.parse(localStorage.getItem("taskflow_tasks")) || [];

let currentFilter = "all";

// Today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Open form
function openForm() {
    document.getElementById("taskForm").style.display = "block";
}

// Close form
function closeForm() {
    document.getElementById("taskForm").style.display = "none";
    clearForm();
}

// Clear input fields
function clearForm() {
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("taskPriority").value = "Medium";
    document.getElementById("taskDate").value = "";
}

// Save tasks
function saveTasks() {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
}

// Add new task
function addTask() {

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("taskPriority").value;
    const date = document.getElementById("taskDate").value;

    if (title === "") {
        alert("Please enter a task title!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        date: date,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();
    updateStats();
    closeForm();
}

// Delete task
function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
    updateStats();
}

// Complete task
function toggleComplete(id) {

    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }
        return task;
    });

    saveTasks();
    renderTasks();
    updateStats();
}

// Set filter from sidebar
function setFilter(filter) {
    currentFilter = filter;
    document.getElementById("filterSelect").value = filter;
    renderTasks();
}

// Display tasks
function renderTasks() {

    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filter = document.getElementById("filterSelect").value;

    let filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            task.description.toLowerCase().includes(search);

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    filteredTasks.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-card" +
            (task.completed ? " completed" : "");

        const info = document.createElement("div");
        info.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description added";

        info.appendChild(heading);
        info.appendChild(description);

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority + " Priority";

        meta.appendChild(priority);

        if (task.date) {
            const date = document.createElement("span");
            date.className = "task-date";
            date.textContent = "📅 " + task.date;
            meta.appendChild(date);
        }

        info.appendChild(meta);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleComplete(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "🗑 Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        card.appendChild(checkbox);
        card.appendChild(info);
        card.appendChild(deleteButton);

        taskList.appendChild(card);
    });
}

// Update dashboard statistics
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("completedTasks").textContent = completed;
}

// Initial display
renderTasks();
updateStats();
