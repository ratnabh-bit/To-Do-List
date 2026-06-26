const button = document.getElementById("addButton");

button.addEventListener("click", function() {
    const inputBox = document.getElementById("taskInput");
    const taskText = inputBox.value.trim();
    if (taskText == "") {
        return;
    }
    const taskList = document.getElementById("taskList");
    const newTask = document.createElement("li");
    newTask.textContent = taskText;

    newTask.addEventListener("click", function() {
        if (newTask.style.textDecoration != "line-through") {
            newTask.style.textDecoration = "line-through";
        }
        else newTask.style.textDecoration = "none";
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function() {
        newTask.remove();
    })

    newTask.appendChild(deleteButton);   
    taskList.appendChild(newTask);
    inputBox.value = "";
});