const Storage = {
    getTasks: function () {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    },

    saveTasks: function (tasks) {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
};
