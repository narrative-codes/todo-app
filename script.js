
let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("tasklist");

      addBtn.addEventListener("click", function(){
        let task = taskInput.value;

             if(task === ""){
              alert("Enter task!");
              return;
             }
             
             let li = document.createElement("li");
             li.textContent = task;
             // delete button
             
             let delBtn = document.createElement("button");
             delBtn.textContent = "Delete";
             
      delBtn.addEventListener("click", function(){
        li.remove();
      });

      li.appendChild(delBtn);
      taskList.appendChild(li);

      taskInput.value = "";
    });


//local tasks

window.onload = function(){
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


   tasks.forEach(function(task){
    addTaskToUI(task);
   });
};


function addTaskToUI(task){
  let li = document.createElement("li");
  li.textContent = task;

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", function(){
    li.remove();
    removeFormStorage(task);
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}


//  save task
function saveTask(task){
  let tasks = JSON.parse(localStorage.getItem("tasks"))  || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//remove task

function removeFormStorage(task){
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addBtn.addEventListener("click", function(){
  let task = taskInput.value;

    if(task === "") return;

    addTaskToUI(task);
    saveTask(task);

    taskInput.value = ""
});



































































































































