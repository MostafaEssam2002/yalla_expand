function groupBy(items, key) { 
    if(items.length===0){
        return {}
    }
    return items.reduce((acc,curr)=>{
        const groupKey = typeof key === "function"? key(curr): curr[key];
        if (groupKey === undefined) {
            return acc;
        }
        // Nullish Assignment
        // (acc[curr[key]] ??= []).push(curr)
        if(!acc[groupKey]){
            acc[groupKey]=[]
        }
        acc[groupKey].push(curr)
        return acc
    },{})
}
const users = [
    { name: "Ali", role: "admin" },
    { name: "Sara", role: "user" },
    { name: "Omar", role: "admin" },
    { name: "zahran",   },
    { name: "Sameh", role: "visitor" },
    { name: "Samer", role: "visitor" },
];
console.log(groupBy(users, "role"));
const arr = [
    { id: 1, active: true },
    { id: 2, active: false },
    { id: 3, active: true }
];

console.log(groupBy(arr, "active"));
const test = [
    { name: "Ali", age: 20 },
    { name: "Sara", age: 16 },
    { name: "Omar", age: 25 }
];

console.log(
    groupBy(test, user =>
        user.age > 18 ? "adult" : "minor"
    )
);