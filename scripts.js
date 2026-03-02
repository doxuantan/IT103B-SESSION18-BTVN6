const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");

const todoList = document.querySelector("#todo-list");
const doingList = document.querySelector("#doing-list");
const doneList = document.querySelector("#done-list");

const statusFilter =
document.querySelector("#status-filter");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// ================= SAVE =================
function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// ================= RENDER =================
function renderTasks(){

    todoList.innerHTML="";
    doingList.innerHTML="";
    doneList.innerHTML="";

    let filteredTasks = tasks;

    if(currentFilter !== "all"){
        filteredTasks =
        tasks.filter(
            task => task.status === currentFilter
        );
    }

    filteredTasks.forEach(task=>{

        const div=document.createElement("div");
        div.className="task";

        let moveBtn="";

        if(task.status==="todo"){
            moveBtn=
            `<button class="move-btn"
             data-id="${task.id}">
             Bắt đầu
             </button>`;
        }
        else if(task.status==="doing"){
            moveBtn=
            `<button class="move-btn"
             data-id="${task.id}">
             Hoàn thành
             </button>`;
        }

        div.innerHTML=`
            <p>${task.name}</p>
            ${moveBtn}
            <button class="delete-btn"
            data-id="${task.id}">
            Xóa
            </button>
        `;

        if(task.status==="todo")
            todoList.appendChild(div);

        if(task.status==="doing")
            doingList.appendChild(div);

        if(task.status==="done")
            doneList.appendChild(div);
    });
}


// ================= ADD TASK =================
taskForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name = taskInput.value.trim();

    if(!name) return;

    const newTask={
        id:Date.now(),
        name:name,
        status:"todo"
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value="";
});


// ================= MOVE + DELETE =================
document.body.addEventListener("click",(e)=>{

    const id = Number(e.target.dataset.id);

    // DELETE
    if(e.target.classList.contains("delete-btn")){
        tasks =
        tasks.filter(task=>task.id!==id);

        saveTasks();
        renderTasks();
    }

    // MOVE STATUS
    if(e.target.classList.contains("move-btn")){

        const task =
        tasks.find(task=>task.id===id);

        if(task.status==="todo")
            task.status="doing";
        else if(task.status==="doing")
            task.status="done";

        saveTasks();
        renderTasks();
    }

});


// ================= FILTER =================
statusFilter.addEventListener("change",()=>{
    currentFilter =
    statusFilter.value;

    renderTasks();
});


// ================= INIT =================
renderTasks();