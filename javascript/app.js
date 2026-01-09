const App = {
    tasks: Storage.getTasks(),

    init: function () {
        UI.renderTasks(this.tasks);

        document
            .getElementById("addTaskBtn")
            .addEventListener("click", this.addTask.bind(this));
    },

    addTask: function () {
        const input = document.getElementById("taskInput");
        const taskText = input.value.trim();

        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        this.tasks.push(taskText);
        Storage.saveTasks(this.tasks);
        UI.renderTasks(this.tasks);

        input.value = "";
    },

    deleteTask: function (index) {
        this.tasks.splice(index, 1);
        Storage.saveTasks(this.tasks);
        UI.renderTasks(this.tasks);
    },

    editTask: function (index) {
        const newTask = prompt("Edit task:", this.tasks[index]);

        if (newTask !== null && newTask.trim() !== "") {
            this.tasks[index] = newTask.trim();
            Storage.saveTasks(this.tasks);
            UI.renderTasks(this.tasks);
        }
    }
};

App.init();
