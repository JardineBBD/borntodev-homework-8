function taskList() {
    let get_task = document.getElementById("taskInput").value;

    if(get_task.trim() === "") return;

    const li = document.createElement("li");
    const text = document.createElement("span");
    const button = document.createElement("button");

    text.innerText = get_task;

    button.className = "done_button";
    button.innerText = "Done";

    button.addEventListener("click", function(){

        if(!li.classList.contains("completed")){
            li.classList.add("completed");
            button.innerText = "Delete";
        }
        else{
            li.remove();
        }

    });

    li.appendChild(text);
    li.appendChild(button);

    document.querySelector(".task_list").appendChild(li);

    document.getElementById("taskInput").value = "";
}

document.getElementById("addTaskButton").addEventListener("click", taskList);