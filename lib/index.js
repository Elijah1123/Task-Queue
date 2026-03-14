let taskQueue = [];
let isProcessing = false;

function addTask() {
    const input = document.getElementById('taskInput');
    const taskName = input.value.trim();

    if (taskName === "") return;

    // Add task to queue
    taskQueue.push(taskName);
    input.value = "";

    // Add to persistent list
    addTaskToList(taskName);

    processQueue();
}

// Add task to persistent <ul>
function addTaskToList(taskName) {
    const list = document.getElementById('task-list');
    const li = document.createElement('li');
    li.innerText = taskName;
    li.style.padding = "6px 10px";
    li.style.borderBottom = "1px solid #ddd";
    list.appendChild(li);
}

async function processQueue() {
    if (isProcessing || taskQueue.length === 0) return;

    isProcessing = true;

    const currentTask = taskQueue.shift();

    renderToast(currentTask);

    setTimeout(() => {
        isProcessing = false;
        processQueue();
    }, 2500);
}

function renderToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = `Processing: ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 2000);
}