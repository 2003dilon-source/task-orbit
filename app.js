document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Data
    const tasks = Storage.get('tasks');
    const user = localStorage.getItem('username') || 'Explorer';

    // 2. Handle Dashboard Logic
    if (document.getElementById('user-display')) {
        document.getElementById('user-display').innerText = user;
        document.getElementById('total-count').innerText = tasks.length;
        document.getElementById('date-display').innerText = UI.formatDate();
    }

    // 3. Handle Task Logic
    const taskForm = document.getElementById('task-form');
    if (taskForm) {
        const taskList = document.getElementById('task-list');
        const renderTasks = () => {
            taskList.innerHTML = tasks.map(t => `<li class="task-item">${t}</li>`).join('');
        };
        renderTasks();

        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = document.getElementById('task-input').value;
            tasks.push(val);
            Storage.save('tasks', tasks);
            location.reload(); 
        });

        document.getElementById('clear-tasks').addEventListener('click', () => {
            Storage.clear('tasks');
            location.reload();
        });
    }

    // 4. Handle Settings Logic
    const saveBtn = document.getElementById('save-settings');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const newName = document.getElementById('username-input').value;
            if (newName) {
                localStorage.setItem('username', newName);
                alert('Settings Saved!');
            }
        });
    }
});