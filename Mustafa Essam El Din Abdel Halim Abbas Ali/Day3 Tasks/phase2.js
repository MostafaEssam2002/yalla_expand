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
}
const manager = new TaskManager();
// const store = createTaskStore();
manager.addTask({ title: 'Learn closures' });
manager.addTask({ title: 'Learn js' });
manager.addTask({ title: 'Learn Ts' });
manager.removeTask(1);
manager.tasks[1].markComplete();
// manager.updateTask(2, { done: true });
manager.updateTask(3, { id: 1000,title:"Test " });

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


console.log(manager.getTasks());

// console.log(manager.getTasksByPriority("high"));
