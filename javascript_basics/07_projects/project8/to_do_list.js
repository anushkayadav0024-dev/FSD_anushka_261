const inputbox = document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");
const taskForm = document.getElementById("task-form");

function addTask(event){
    event.preventDefault();
    const task = inputbox.value.trim();

    if(!task){
        inputbox.focus();
        return;
    }

    const li = document.createElement("li");
    li.append(document.createTextNode(task));

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${task}`);
    removeButton.textContent = "\u00d7";
    li.appendChild(removeButton);
    listcontainer.appendChild(li);

    inputbox.value="";
    inputbox.focus();
    saveData();
}

taskForm.addEventListener("submit", addTask);

listcontainer.addEventListener("click", function(event){
    const removeButton = event.target.closest("button, span");
    const taskItem = event.target.closest("li");

    if(!taskItem || !listcontainer.contains(taskItem)){
        return;
    }

    if(removeButton){
        taskItem.remove();
    }else{
        taskItem.classList.toggle("checked");
    }
    saveData();
});

function saveData(){
    localStorage.setItem("data",listcontainer.innerHTML);
}

function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data") || "";
}
showTask();