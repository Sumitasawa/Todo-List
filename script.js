const itemName = document.getElementById("item-name");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("Priorty");
const addBtn = document.getElementById("addBtn");

const todaysList = document.getElementById("todays-list");
const futureList = document.getElementById("Future-list");
const completedList = document.getElementById("Completed-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  todaysList.innerHTML = "";
  futureList.innerHTML = "";
  completedList.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];
  let todayCounter = 1;
  let futureCounter = 1;
  let completedCounter = 1;

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    if (task.completed) {
    taskDiv.style.backgroundColor = "white";
    taskDiv.style.color = "black";
    taskDiv.style.border = "2px solid black";  
    taskDiv.style.borderRadius = "10px";  
      taskDiv.innerHTML = `
        <p>${completedCounter}. ${task.name}</p>
        <p>${task.date}</p>
        <p>Priority: ${task.priority}</p>
       <button class="delete" style="background-color:white; color:black;">🗑</button>
      `;

      taskDiv.querySelector(".delete").addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      completedList.appendChild(taskDiv);
      completedCounter++;
    } else {
      taskDiv.style.backgroundColor = "black";
      taskDiv.style.color = "white";

      if (task.date === today) {
        taskDiv.innerHTML = `
          <p>${todayCounter}. ${task.name}</p>
          <p>${task.date}</p>
          <p>Priority: ${task.priority}</p>
          <button class="complete">✔</button>
          <button class="delete">🗑</button>
        `;
        todayCounter++;
        todaysList.appendChild(taskDiv);
      } else {
        taskDiv.innerHTML = `
          <p>${futureCounter}. ${task.name}</p>
          <p>${task.date}</p>
          <p>Priority: ${task.priority}</p>
          <button class="complete">✔</button>
          <button class="delete">🗑</button>
        `;
        futureCounter++;
        futureList.appendChild(taskDiv);
      }

      taskDiv.querySelector(".complete").addEventListener("click", () => {
        tasks[index].completed = true;
        saveTasks();
        renderTasks();
      });

      taskDiv.querySelector(".delete").addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });
    }
  });
}

addBtn.addEventListener("click", () => {
  if (itemName.value.trim() === "" || deadline.value === "" || priority.value === "Priorty") {
    alert("Please fill all fields!");
    return;
  }

  const newTask = {
    name: itemName.value,
    date: deadline.value,
    priority: priority.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  itemName.value = "";
  deadline.value = "";
  priority.value = "Priorty";
});

renderTasks();
