class Task {
    constructor(title, priority = "normal") {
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
        this.id = 1;
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }

        this.events[event].push(callback);
    }

    emit(event, data) {
        if (!this.events[event]) {
            return;
        }

        this.events[event].forEach(callback => callback(data));
    }

    addTask(task) {
        const newTask = new Task(task.title, task.priority);

        newTask.id = this.id++;

        this.tasks.push(newTask);

        this.emit("taskAdded", newTask);

        return newTask;
    }

    removeTask(id) {
        const index = this.tasks.findIndex(task => task.id === id);

        if (index === -1) {
            return false;
        }

        const deletedTask = this.tasks[index];

        this.tasks.splice(index, 1);

        this.emit("taskRemoved", deletedTask);

        return true;
    }

    updateTask(id, updates) {
        const task = this.tasks.find(task => task.id === id);

        if (!task) {
            return false;
        }

        const { id: _, ...rest } = updates;

        Object.assign(task, rest);

        this.emit("taskUpdated", task);

        return task;
    }

    completeTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (!task) {
            return false;
        }

        task.markComplete();

        this.emit("taskCompleted", task);

        return task;
    }

    getTasks() {
        return this.tasks.map(task => ({ ...task }));
    }

    getTasksByPriority(priority) {
        return this.tasks.filter(task => task.priority === priority);
    }

    async syncTask(task) {
        console.log("Saving:", task.title);

        try {
            const savedTask = await saveTaskToServer(task);

            console.log("Saved:", savedTask.title);

            return savedTask;
        } catch (err) {
            console.log(err.message);
            return null;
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
const loadTasksWithThen = function(manager){
    fetchTasksFromServer().then((tasks)=>{
        tasks.forEach(task => {
            manager.addTask(task)
            // console.log(manager.getTasks())
        });
    }).catch((error)=>{
        console.error(error.message);
})}
async function loadTasksWithAsync(manager) {
    try {
        const tasks = await fetchTasksFromServer();
        tasks.forEach(task => manager.addTask(task));
    } catch (error) {
        console.error(error);
    }
}
async function syncTasks() {
    const tasks = [
        { title: "mearn", priority: "high" },
        { title: "mean", priority: "normal" },
        { title: "reids", priority: "medium" },
        { title: "linux", priority: "higj" },
        { title: "sql", priority: "higj" },
    ];

    for (const task of tasks) {
        console.log("Start", task.title, Date.now());
        await manager.syncTask(task);
        console.log("Finished", task.title, Date.now());
    }
}
const debounce = function (fn, delay = 300) {
    let timeout;

    return function (...args) {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            fn(...args);
        }, delay);
    };
};
const manager = new TaskManager();
async function main(){
    manager.on("taskAdded", (task) => {
        console.log("Task Added:", task.title);
    });

    manager.on("taskRemoved", (task) => {
        console.log("Task Removed:", task.title);
    });

    manager.on("taskUpdated", (task) => {
        console.log("Task Updated:", task.title);
    });

    manager.on("taskCompleted", (task) => {
        console.log("Task Completed:", task.title);
    });
    await loadTasksWithAsync(manager);
    console.log(manager.getTasks());
    const debouncedSave = debounce((task)=>{manager.syncTask(task)},300);
    console.log("Debounce Test");

    for (let i = 1; i <= 10; i++) {
        debouncedSave({ title: `Task ${i}` });
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
    const task =  manager.addTask({ title: "Node" });
    debouncedSave(task);
    setTimeout(() => {
        const completedTask = manager.completeTask(task.id);
        debouncedSave(completedTask);
    }, 1000);
    setTimeout(() => {
        const t20 = manager.addTask({ title: "CSS" });
        debouncedSave(t20);
    }, 2000);
    const t1 = manager.addTask({
        title: "HTML"
    });
    
    debouncedSave(t1);
    
    const t2 = manager.addTask({
        title: "CSS"
    });
    
    debouncedSave(t2);
    manager.updateTask(task.id, {
            priority: "high"
        });
    const completedTask = manager.completeTask(t1.id);
    debouncedSave(completedTask);
    manager.removeTask(t2.id);
    console.log("Task removed");
}
main()
// const store = createTaskStore();
// manager.addTask({ title: 'Learn closures' });
// manager.addTask({ title: 'Learn js' });
// manager.addTask({ title: 'Learn Ts' });
// manager.removeTask(1);
// manager.tasks[1].markComplete();
// manager.updateTask(2, { done: true });
// manager.updateTask(3, { id: 1000,title:"Test " });

// Step 1

// console.log("start step 2 ")
// // loadTasksWithThen()
// // step2
// const task = manager.addTask({title:"mostafa essam",priority:"high"})
// await manager.syncTask(task);
// // step3
// console.log("start step 3 ")

// // broken - explain why, then fix it
// // tasks.forEach(async (task) => {
// //     await saveTaskToServer(task);
// //     console.log("saved", task.title);
// // });
// // The forEach version does not wait because forEach does not understand or await Promises. It immediately calls the async callback for every element, so all save operations start at nearly the same time. The await only pauses the individual callback, not the loop itself. Using a for...of loop with await pauses the loop until each saveTaskToServer() call finishes, ensuring that tasks are saved one at a time and in order.

// syncTasks()

// // const addFn = manager.addTask;
// // const addFn = manager.addTask.bind(manager);
// // const addFn =(task)=>{ manager.addTask(task)};
// // addFn(new Task('this will break')); // TypeError - why?
// // console.log(Task.prototype);
// // const manager = new TaskManager();

// // manager.addTask(new Task("Learn JS"));
// // manager.addTask(new Task("Learn Node", "high"));
// // manager.addTask(new Task("Learn SQL", "low"));

// // manager.updateTask(2, {
// //     done: true
// // });

// // console.log(manager.getTasksByPriority("high"));
