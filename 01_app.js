document.addEventListener( 'DOMContentLoaded', ()=>{
    const todoInput = document.getElementById("todo-input");
    const addTaskButton = document.getElementById("add-task-btn");
    const todoList = document.getElementById("todo-list");


    let tasks = JSON.parse(localStorage.getItem("tasks"))  || [];     // i aslo want to runt this some code as soon as the page loads thus inside document.addeventlistner  ,as soon as dom conrtent loads it occurs
    // take tasks from the local storage and store in array, we converted tasks in to string thus convert back to obj bcoz here we need array of objs
    // if no tasks present in the local storage then give an empty array
    

    tasks.forEach(task => renderTask(task))
    // for each loop on each task of array an then run rendertask func for each task
    
    addTaskButton.addEventListener("click", () => {
        const taskText = todoInput.value.trim();   // removes extra spaces at the end of input
        if(taskText === "") return; 
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
        };
        tasks.push(newTask);
        saveTasks();        // as soon as i push a new task in array it will be stored in the local storage
        renderTask(newTask);
        todoInput.value = "";  // clear the input
        console.log(tasks);
    
    });

    function renderTask(task){
        const li = document.createElement("li")
        li.setAttribute( "data-id", task.id ) 
        if(task.completed) li.classList.add("completed")   //if the task is completed this li will add a claslist completed to it
        li.innerHTML = ` <span>${task.text}</span>  
                         <button>Delete</button>   `;

        li.addEventListener("click", (e)=>{
            if(e.target.tagName === "BUTTON") return 
            task.completed = !task.completed
            li.classList.toggle('completed')  // so this to remove or add the class completed
            saveTasks()
        })

        li.querySelector("button").addEventListener( "click", (e)=>{
            e.stopPropagation();
            tasks = tasks.filter( (t) => t.id !== task.id );
            li.remove();
            saveTasks();
        } )

        todoList.appendChild(li);
    
    }

    function saveTasks(){
        localStorage.setItem( "tasks", JSON.stringify(tasks) )  // setitem is used to add something in local storage , it takes key value pair , the value must be string
    }
} )