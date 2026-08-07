function  myPromiseAll(promises) {
    if(promises.length===0){
        return resolve([])
    }
    return new Promise((resolve,reject)=>{
        let count = 0
        const result = []
        for(let i =0 ; i <promises.length ; i++){
            Promise.resolve(promises[i]).then((val)=>{
                result[i] = val
                count ++;
                if(count===promises.length){
                    resolve(result)
                }
            }).catch(error=>{
                reject(error)
            })
        }
    })
}
myPromiseAll([
    Promise.resolve(1),
    2,
    new Promise((res) => setTimeout(() => res(3), 100)),
]).then(console.log); // [ 1, 2 ,3]