let tasks = [];

// Add a new task
function addTask() {
  const name = document.getElementById('taskInput').value.trim();
  const start = document.getElementById('taskStart').value;
  const end = document.getElementById('taskEnd').value;

  if (!name || !start || !end) {
    alert("Please fill all fields!");
    return;
  }

  const startDate = new Date(start);
  const endDate = new Date(end);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    alert("Invalid date/time.");
    return;
  }

  if (endDate <= startDate) {
    alert("End time must be after start time!");
    return;
  }

  // Create task element
  const li = document.createElement('li');
  li.innerHTML = `
    <div class="task-header">
      <span>${name}</span>
      <span class="status Pending">Pending</span>
    </div>
    <div>Start: ${startDate.toLocaleString()}</div>
    <div>End: ${endDate.toLocaleString()}</div>
    <div class="task-actions">
      <button onclick="removeTask(this)">Remove</button>
    </div>
  `;

  document.getElementById('task-list').appendChild(li);

  // Store task in array
  const taskObj = {
    name,
    start: startDate,
    end: endDate,
    element: li,
    statusEl: li.querySelector('.status'),
    status: 'Pending'
  };

  tasks.push(taskObj);

  // Update statuses immediately
  updateTaskStatuses();

  // Clear inputs
  document.getElementById('taskInput').value = "";
  document.getElementById('taskStart').value = "";
  document.getElementById('taskEnd').value = "";
}

// Remove task from list and array
function removeTask(btn) {
  const li = btn.closest('li');
  tasks = tasks.filter(task => task.element !== li);
  li.remove();
}

// Update task statuses every second
function updateTaskStatuses() {
  const now = new Date();
  tasks.forEach(task => {
    if (task.status !== 'Completed' && now >= task.end) {
      task.status = 'Completed';
      task.statusEl.innerText = 'Completed';
      task.statusEl.className = 'status Completed';
    }
  });
}

// Run status check every second
setInterval(updateTaskStatuses, 1000);