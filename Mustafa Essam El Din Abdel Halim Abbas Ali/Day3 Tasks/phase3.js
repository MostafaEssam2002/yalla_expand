class Task {
    constructor(title, priority = 'normal') {
        this.title = title;
        this.priority = priority;
        this.done = false;
    }
    markComplete() {
        this.done = true;
    }
}
class TaskManager {
    constructor() {
        this.tasks = [];
        this.id=1
    }
    addTask(task) { 
        const newTask =new Task(task.title,task.priority)
        newTask.id=this.id++
        this.tasks.push(newTask)
        return newTask
    }
    // addTask=(task)=> { 
    //     const newTask =new Task(task.title,task.priority)
    //     newTask.id=this.id++
    //     this.tasks.push(newTask)
    //     return newTask
    // }
    getTasks(){
        // return [...tasks];
        return this.tasks.map((task)=> ({...task}));
    }
    removeTask(id){
        const index = this.tasks.findIndex(task=>task.id===id)
        if(index===-1){
            return false;
        }
        this.tasks.splice(index,1)
        return true
    }
    updateTask(id, updates){
        const task = this.tasks.find(task=>task.id===id)
        if(!task){
            return false;
        }
        const { id: _, ...rest } = updates;
        Object.assign(task, rest);
        return task
    }
    getTasksByPriority(priority) { 
        return this.tasks.filter(task=>task.priority===priority)
    }
    async syncTask(task){
        try{
            const savedTask = await saveTaskToServer(task)
            console.log("Task saved successfully:", savedTask);
            return savedTask;
        }catch(err){
            console.log(err)
            return null
        }
    }
}
function fetchTasksFromServer() {
    return new Promise((resolve) => {
        setTimeout(() => resolve([{ id: 1, title: 'Fake task' }]), 1000);
    });
}
function saveTaskToServer(task) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2){ 
                reject(new Error('Save failed'));
            }
            else {
                resolve({ ...task, saved: true });
            }
        }, 300);
    });
}
const manager = new TaskManager();
// const store = createTaskStore();
// manager.addTask({ title: 'Learn closures' });
// manager.addTask({ title: 'Learn js' });
// manager.addTask({ title: 'Learn Ts' });
// manager.removeTask(1);
// manager.tasks[1].markComplete();
// manager.updateTask(2, { done: true });
// manager.updateTask(3, { id: 1000,title:"Test " });

// Step 1
const loadTasksWithThen = function(){
    fetchTasksFromServer().then((tasks)=>{
        tasks.forEach(task => {
            manager.addTask(task)
            // console.log(manager.getTasks())
        });
    }).catch((error)=>{
        console.error(error.message);
})}
async function loadTasksWithAsync() {
    try{
        console.log("start step 1 ")
        const tasks = await fetchTasksFromServer()
        tasks.forEach(task => {
            manager.addTask(task)
            // console.log(manager.getTasks());
        });
    }catch(error){
        console.log(error)
    }
}
loadTasksWithAsync()
console.log("start step 2 ")
// loadTasksWithThen()
// step2
const task = manager.addTask({title:"mostafa essam",priority:"high"})
await manager.syncTask(task);
// step3
console.log("start step 3 ")

// broken - explain why, then fix it
// tasks.forEach(async (task) => {
//     await saveTaskToServer(task);
//     console.log("saved", task.title);
// });
// The forEach version does not wait because forEach does not understand or await Promises. It immediately calls the async callback for every element, so all save operations start at nearly the same time. The await only pauses the individual callback, not the loop itself. Using a for...of loop with await pauses the loop until each saveTaskToServer() call finishes, ensuring that tasks are saved one at a time and in order.
async function syncTasks(){
    const tasks = [{title:"mearn",priority:"high"},{title:"mean",priority:"normal"}]
    for (const task of tasks){
        try{
            console.log("Start", task.title, Date.now());
            await saveTaskToServer(task);
            console.log("Saved", task.title, Date.now());
        }catch(error){
            console.log(error.message)
        }
    }
}
syncTasks()

// const addFn = manager.addTask;
// const addFn = manager.addTask.bind(manager);
// const addFn =(task)=>{ manager.addTask(task)};
// addFn(new Task('this will break')); // TypeError - why?
// console.log(Task.prototype);
// const manager = new TaskManager();

// manager.addTask(new Task("Learn JS"));
// manager.addTask(new Task("Learn Node", "high"));
// manager.addTask(new Task("Learn SQL", "low"));

// manager.updateTask(2, {
//     done: true
// });

// console.log(manager.getTasksByPriority("high"));
