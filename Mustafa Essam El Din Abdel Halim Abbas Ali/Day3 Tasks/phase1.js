function createTaskStore(){
    const tasks = [];
    let id = 1;
    function addTask(task){
        const newTask ={id:id++,title:task.title,done: task.done ?? false,}
        tasks.push(newTask)
        return newTask
    }
    function getTasks(){
        // return [...tasks];
        return tasks.map((task)=> ({...task}));
    }
    function removeTask(id){
        const index = tasks.findIndex(task=>task.id===id)
        if(index===-1){
            return false;
        }
        tasks.splice(index,1)
        return true
    }
    function updateTask(id, updates){
        const task = tasks.find(task=>task.id===id)
        if(!task){
            return false;
        }
        const { id: _, ...rest } = updates;
        Object.assign(task, rest);
        return task
    }
    return {
        addTask,
        getTasks,
        removeTask,
        updateTask
    }
}
const store = createTaskStore();
store.addTask({ title: 'Learn closures' });
store.addTask({ title: 'Learn js' });
store.addTask({ title: 'Learn Ts' });
// store.removeTask(1);
store.updateTask(2, { done: true });
store.updateTask(3, { id: 1000,title:"Test " });
// let x=store.getTasks();
// x[2].title="hacked"

// function addManyTasks(store, titles) {
//     for (var i = 0; i < titles.length; i++) {
//         console.log(`i= ${i}`)
//         setTimeout(() => {
//             store.addTask({ title: titles[i] }); // bug lives here
//         }, 100);
//     }
// }
function addManyTasks(store, titles) {
    for (let i = 0; i < titles.length; i++) {
        setTimeout(() => {
            store.addTask({ title: titles[i] }); // bug lives here
        }, 100);
    }
}
addManyTasks(store, ["html", "css", "js", "node", "sql"]);

setTimeout(() => {
    console.log(store.getTasks());
}, 200);
// addManyTasks(store, ["html","css","js","node","sql"])
console.log(store.getTasks())