
let formTask = document.getElementById("form-task");//Traer elementos del DOM
let inputTitle = document.getElementById("title");
let inputDescription = document.getElementById("description");
let taskList = document.getElementById("taskList");
let totalTasks = document.getElementById("totalTasks");
let pendingTasks = document.getElementById("pendingTasks");
let completedTasks = document.getElementById("completedTasks");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];//TRae el date, lo convierte en array con parse y sino hay nada, usa array vacío

showTasks();//Muestra las tareas automáticamente al abrir la página.

formTask.addEventListener("submit", function (e) {//Detecta cuando el usuario agrega una tarea.
  e.preventDefault();//Evito el comportamiento por defecto del formulario para manejar todo con JavaScript.
  let title = inputTitle.value.trim();
  let description = inputDescription.value.trim();//Toma lo que escribió el usuario. Trim:elimina espacios innecesarios

    if (title == "") {//Verifica que el título no esté vacío.
        alert("Title is required");
        return;
    }

  let newTask = {//Crea un objeto tarea.
    id: Date.now(),//único (basado en tiempo)
    title: title,
    description: description,
    completed: false//estado de la tarea
  };
  tasks.push(newTask);//agrega la tarea al array
  localStorage.setItem("tasks", JSON.stringify(tasks));//guarda todo en localStorage
  formTask.reset();//Vacía los inputs.

  showTasks();//Actualiza la lista en pantalla.
});
//La función showTasks recorre el array de tareas, crea elementos HTML dinámicamente y los agrega al DOM. Además, cambia el estilo según si la tarea está completada o no.
function showTasks() {//Primero limpio el contenedor para evitar duplicados.
  taskList.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {//Recorre todas las tareas
    let task = tasks[i];
    let li = document.createElement("li");//Crea un elemento HTML dinámico

        if (task.completed == true) {//Aplica estilo tachado y cambia botón, Si no está completada muestra normal
        li.innerHTML = `
            <h3 class="completed">${task.title}</h3>
            <p class="completed">${task.description}</p> 
            <div class="task-buttons">
            <button onclick="changeStatus(${task.id})">Mark as pending</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `; //arma la tarjeta de la tarea
        } else {
        li.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <div class="task-buttons">
            <button onclick="changeStatus(${task.id})">Complete</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        }
    taskList.appendChild(li);//la muestra en pantalla (DOM)
  }
  updateCounters();//Actualizar contadores
}

function changeStatus(id) {//Cambiar estado (completar tarea), Busca la tarea por id.
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id == id) {
      tasks[i].completed = !tasks[i].completed;//Uso el operador ! para alternar el estado de la tarea entre completada y pendiente.
    }//true → false  false → true
  }
  localStorage.setItem("tasks", JSON.stringify(tasks));//Guardar y actualizar
  showTasks();
}
function deleteTask(id) { //Eliminar tarea
  tasks = tasks.filter(function (task) {
    return task.id != id; //Elimina la tarea del array.
  });//Uso filter() para crear un nuevo array sin la tarea seleccionada.

  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}
function updateCounters() {//Recorro el array de tareas y cuento cuántas están completadas y cuántas pendientes para mostrarlas en pantalla.
  totalTasks.innerText = tasks.length;//total
  let pending = 0;
  let completed = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed == true) {//Contar pendientes y completadas. 
      completed++;//Suma completadas
    } else {
      pending++;//suma pendientes
    }
  }
  pendingTasks.innerText = pending;//Mostrar resultados
  completedTasks.innerText = completed;
}