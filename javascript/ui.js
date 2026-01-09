const UI = {
    taskList: document.getElementById("taskList"),

    renderTasks: function (tasks) {
        this.taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");

            li.innerHTML = `
                <span>${task}</span>
                <div class="task-actions">
                    <button class="edit" onclick="App.editTask(${index})">Edit</button>
                    <button onclick="App.deleteTask(${index})">Delete</button>
                </div>
            `;

            this.taskList.appendChild(li);
        });
    }
};
