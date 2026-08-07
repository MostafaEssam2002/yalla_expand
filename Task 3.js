Array.prototype.myMap = function(callback,thisArg ){
    if (this == null) {
        throw new TypeError("Cannot read properties of null or undefined");
    }
    if(typeof callback !== "function"){
        throw new TypeError(`${callback} is not a function`);
    }
    const O = Object(this);
    const len = O.length >>> 0;
    const arr = new Array(len);
    for(let i=0;i<len;i++){
        if(i in O){
            arr[i]= (callback.call(thisArg,O[i],i,O))
        } 
    }
    return arr
}
console.log([1, 2, 3].myMap((x, i, arr) => x * 2));
// console.log([1, 2, 3].myMap( 2));
// [2, 4, 6]
console.log([1, 2, 3].myMap(function(x) {
return x + this.offset;
}, { offset: 10 }));
// [11, 12, 13]
console.log([1, , 3].myMap(x => x * 2));
// [2, <1 empty item>, 6]