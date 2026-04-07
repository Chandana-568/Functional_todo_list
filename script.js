let button = document.getElementById("addBtn");
let task = document.getElementById("task");
let list = document.getElementById("itemList");
let count=document.getElementById("counter");

function createUpdate() {
    let totalTasks=list.querySelectorAll("li").length;
    let completedTasks=list.querySelectorAll(".completed").length;

    count.textContent=`Total-Tasks: ${totalTasks} | Completed-Tasks: ${completedTasks}`;
}
task.addEventListener("keydown" , (e)=>{
    if(e.key==="Enter"){
        button.click();
    }
});

function createTask(taskText) {
  let listesItem = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = taskText;

  // toggle complete
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
    createUpdate();
  });

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  // delete task
  deleteBtn.addEventListener("click", () => {
    let storedTasks=JSON.parse(localStorage.getItem("tasks")) ||[];
    let updatedTasks=storedTasks.filter((t) => t!==taskText);
    localStorage.setItem("tasks" , JSON.stringify(updatedTasks));
    listesItem.remove();
        createUpdate();

  });

  listesItem.appendChild(span);
  listesItem.appendChild(deleteBtn);
  list.appendChild(listesItem);
      createUpdate();

}

let storedTasks = localStorage.getItem("tasks");

if (storedTasks !== null) {
  let tasksArray = JSON.parse(storedTasks);

  tasksArray.forEach((t) => {
    createTask(t);
  });
}


button.addEventListener("click", () => {
  let taskByuser = task.value.trim();

  if (taskByuser === "") {
    alert("Enter something to continue!");
  } else {
    createTask(taskByuser);

    // save to localStorage
    let storedTasks = localStorage.getItem("tasks");
    let tasksArray;

    if (storedTasks === null) {
      tasksArray = [];
    } else {
      tasksArray = JSON.parse(storedTasks);
    }

    tasksArray.push(taskByuser);
    localStorage.setItem("tasks", JSON.stringify(tasksArray));

    task.value = "";
  }
});