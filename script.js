let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// adicionar tarefa
function addTask(){
        let taskText = taskInput.value;
        if(taskText === ""){
        alert("Digite uma tarefa!");
        return;
    }
    createTaskElement(taskText);
    saveTasks();
    taskInput.value = "";
}

// criar elemento da tarefa
function createTaskElement(taskText){
    let li = document.createElement("li");
    li.textContent = taskText;

    // marcar como concluída
    li.addEventListener("click", function(){
        li.classList.toggle("completed");
        saveTasks();
    });

    // botão deletar
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = function(){
        li.remove();
        saveTasks();
    };
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// salvar tarefas
function saveTasks(){
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(function(task){
        let text = task.firstChild.textContent;
        let completed = task.classList.contains("completed");
        tasks.push({
            text: text,
            completed: completed
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// carregar tarefas
function loadTasks(){
    let savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if(savedTasks){
        savedTasks.forEach(function(task){
            createTaskElement(task.text);
            let lastTask = taskList.lastChild;
            if(task.completed){
                lastTask.classList.add("completed");
            }
        });
    }
}

loadTasks();